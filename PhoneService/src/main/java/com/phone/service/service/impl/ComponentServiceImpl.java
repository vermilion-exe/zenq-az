package com.phone.service.service.impl;

import com.phone.service.dto.request.*;
import com.phone.service.entity.CPU;
import com.phone.service.entity.Camera;
import com.phone.service.entity.GPU;
import com.phone.service.enums.MemoryType;
import com.phone.service.repository.*;
import com.phone.service.service.ComponentService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class ComponentServiceImpl implements ComponentService {

    private final CpuRepository cpuRepository;
    private final GpuRepository gpuRepository;
    private final MemoryRepository memoryRepository;
    private final DisplayRepository displayRepository;
    private final BatteryRepository batteryRepository;
    private final CameraRepository cameraRepository;

    @Override
    public List<RequestCpu> getAllCpus() {
        return cpuRepository.findAll().stream().map(cpu -> RequestCpu.builder().id(cpu.getId()).name(cpu.getName()).build()).toList();
    }

    @Override
    public List<RequestGpu> getAllGpus() {
        return gpuRepository.findAll().stream().map(gpu -> RequestGpu.builder().id(gpu.getId()).name(gpu.getName()).build()).toList();
    }

    @Override
    public List<RequestMemory> getAllRams() {
        return memoryRepository.findAllByType(MemoryType.RAM).stream().map(memory -> RequestMemory.builder().id(memory.getId()).type(memory.getType().toString()).capacity(memory.getCapacity()).build()).toList();
    }

    @Override
    public List<RequestMemory> getAllStorages() {
        return memoryRepository.findAllByType(MemoryType.SSD).stream().map(memory -> RequestMemory.builder().id(memory.getId()).type(memory.getType().toString()).capacity(memory.getCapacity()).build()).toList();
    }

    @Override
    public List<RequestDisplay> getAllDisplays() {
        return displayRepository.findAll().stream().map(display -> RequestDisplay.builder().id(display.getId()).type(display.getType()).build()).toList();
    }

    @Override
    public List<RequestBattery> getAllBatteries() {
        return batteryRepository.findAll().stream().map(battery -> RequestBattery.builder().id(battery.getId()).capacity(battery.getCapacity()).build()).toList();
    }

    @Override
    public List<RequestCamera> getAllCameraResolutions() {
        return cameraRepository.findAll().stream().map(camera -> RequestCamera.builder().id(camera.getId()).resolution(camera.getResolution()).build()).toList();
    }
}
