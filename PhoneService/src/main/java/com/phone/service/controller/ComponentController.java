package com.phone.service.controller;

import com.phone.service.dto.request.*;
import com.phone.service.service.ComponentService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/v1/zeng/component")
@RequiredArgsConstructor
public class ComponentController {

    private final ComponentService componentService;

    @GetMapping("/cpu")
    public List<RequestCpu> getAllCpus() {
        return componentService.getAllCpus();
    }

    @GetMapping("/gpu")
    public List<RequestGpu> getAllGpus() {
        return componentService.getAllGpus();
    }

    @GetMapping("/ram")
    public List<RequestMemory> getAllRams() {
        return componentService.getAllRams();
    }

    @GetMapping("/storage")
    public List<RequestMemory> getAllStorages() {
        return componentService.getAllStorages();
    }

    @GetMapping("/display")
    public List<RequestDisplay> getAllDisplays() {
        return componentService.getAllDisplays();
    }

    @GetMapping("/battery")
    public List<RequestBattery> getAllBatteries() {
        return componentService.getAllBatteries();
    }

    @GetMapping("/camera")
    public List<RequestCamera> getAllCameras() {
        return componentService.getAllCameraResolutions();
    }

}
